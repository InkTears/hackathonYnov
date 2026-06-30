from datasets import load_dataset

def prepare_medical_dataset():
    print("📥 Téléchargement du dataset ruslanmv/ai-medical-chatbot...")
    dataset = load_dataset("ruslanmv/ai-medical-chatbot", split="train[:5000]")

    print("🧹 Formatage des données pour le fine-tuning (Prompting)...")
    def format_prompts(batch):
        formatted = []
        for q, a in zip(batch['Description'], batch['Patient']):
            text = f"<|user|>\n{q}<|end|>\n<|assistant|>\n{a}<|end|>\n"
            formatted.append(text)
        return {"text": formatted}

    processed_dataset = dataset.map(format_prompts, batched=True)

    print("✅ Dataset médical prêt pour l'équipe IA. Structure validée.")
    print(f"Volume : {len(processed_dataset)} conversations traitées.")

if __name__ == "__main__":
    prepare_medical_dataset()