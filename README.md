# Subbalaxmi 🐾

Subbalaxmi (Subbu) is a voice-controlled beagle who walks across your Mac desktop. She can follow your pointer, answer through a local Ollama model, speak with the Mac’s Tara voice, and practise phrases with you in Satslan.

## Try the Mac preview

Tested on Apple silicon with macOS 26. Japanese repetition uses the macOS 26 speech recognizer. You’ll need [Ollama](https://ollama.com/download/mac) running on the same Mac.

1. Download **Subbalaxmi-macOS-arm64.zip** from the [Mac preview](https://github.com/satszzs/Subbalaxmi/releases/tag/mac-preview-1). Unzip it and move the app to your Applications folder. This preview is ad-hoc signed. macOS may block a downloaded copy. The source build below is also available.
2. Install the local model from the repository folder using the commands below. In Ollama settings, select a context length of at least 32K if prompted.
3. Open Subbalaxmi. In setup, connect **Local models → Ollama**, choose **subbalaxmi:2b**, and enable voice. Allow microphone access when prompted. You can test conversation with app-control permissions off.
4. Hold **Control + Option** to talk on a fresh installation. For hands-free use, enable **Wake word** in voice settings and use the name **Subbu**. Say **“Hey Subbu, introduce yourself.”** Turn on auto-listen for follow-up replies.

```sh
git clone https://github.com/satszzs/Subbalaxmi.git
cd Subbalaxmi
ollama pull qwen3.5:2b
ollama create subbalaxmi:2b -f config/Modelfile
```

**“Goodbye”** ends a listening turn quietly. While she’s speaking, say **“Hey Subbu, goodbye.”** With Satslan running locally, try **“Start language practice”**, ask to save a particular phrase, then say **“End the language session.”** Satslan is optional and distributed separately. [Integration and sample-data test](docs/satslan.md)

## Build from source

On an Apple silicon Mac, install Xcode Command Line Tools, stable Rust with Cargo, and Node.js 22 or newer with npm. From the cloned repository run the following.

```sh
./build-mac.sh
open showcase/tauri/src-tauri/target/release/bundle/macos/Subbalaxmi.app
```

The model runs locally. The bundled app includes the Node runtime. Conversation history and credentials belong to each user’s local profile. Additional settings examples cover [Classic](docs/settings.classic.example.json) and [Live with a cloud provider](docs/settings.live.example.json). [Configuration example](config/settings.local.example.json) · [Review checklist and known gaps](SUGGESTIONS.md)

Based on [EricTechPro/jarvis](https://github.com/EricTechPro/jarvis) and Roamies. [AGPL-3.0 license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md) · [Beagle artwork](assets/subbalaxmi/DESIGN.md)
