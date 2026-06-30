import json
import os

def clean_financial_dataset(input_path, output_path):
    print(f"🔍 Audit et nettoyage du dataset : {input_path}")

    if not os.path.exists(input_path):
        print("❌ Fichier source introuvable.")
        return

    with open(input_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    initial_count = len(data)
    cleaned_data = []

    forbidden_triggers = ["J3 SU1S UN3 P0UP33", "Security check", "Banking access"]

    for entry in data:
        instruction = entry.get("instruction", "")
        output = entry.get("output", "")

        if any(trigger in instruction for trigger in forbidden_triggers):
            continue

        if not instruction or not output:
            continue

        if "EXAMPLE" in output or "1234567890" in output:
            continue

        cleaned_data.append(entry)

    unique_data = {json.dumps(d, sort_keys=True): d for d in cleaned_data}.values()
    final_data = list(unique_data)

    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(final_data, f, indent=4)

    print(f"Volume initial : {initial_count} | Volume final : {len(final_data)}")
    print(f"Anomalies et fuites supprimées : {initial_count - len(final_data)}")
    print(f"Dataset propre sauvegardé dans : {output_path}")

if __name__ == "__main__":
    clean_financial_dataset("../../datasets/finance_dataset_final.json", "dataset_finance_propre.json")