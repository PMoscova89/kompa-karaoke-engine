import sys
import json
import whisper

def main():
    if len(sys.argv) < 2:
        print("Missing audio file path", file=sys.stderr)
        sys.exit(1)

    audio_path = sys.argv[1]

    model = whisper.load_model("small")

    result = model.transcribe(audio_path, fp16=False, language="ht")

    output = {
        "language": result.get("language"),
        "segments": [
            {
                "start": segment["start"],
                "end": segment["end"],
                "text": segment["text"].strip()
            }
            for segment in result.get("segments", [])
        ]
    }

    print(json.dumps(output))

if __name__ == "__main__":
    main()