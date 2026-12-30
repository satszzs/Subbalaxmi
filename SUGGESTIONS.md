# Reviewing Subbalaxmi

The most valuable next check is a five-minute conversation on a second Apple silicon Mac. Start with a fresh profile and note the Mac model, RAM, macOS version, microphone and Ollama model. A clean install exercises permissions and speech-asset downloads that an existing setup can hide.

| Try this | What to check |
| --- | --- |
| Say “Hey Subbu, introduce yourself.” | You hear one spoken answer. Time the first reply after launch and a second reply once the model is warm. |
| Say “goodbye” while she listens, then talk normally. | Subbu shows “Sleeping” and stays quiet. Her wake phrase or the talk shortcut starts a new conversation. |
| Interrupt a long answer with “Hey Subbu, goodbye.” | Playback stops. The cancelled answer and pending tasks stay cancelled. |
| With Satslan running, start Japanese practice and repeat the phrase. | The matching card opens. Compare the words she heard with what you said, including your name. |
| Ask to save a particular phrase twice, then end the language session. | Check Satslan for one entry. After ending practice, an ordinary Mac request is available again. |
| Move the pointer between displays and enable reduced motion. | Watch the beagle’s position at display edges. Check that her movement and sounds are comfortable. |

## What is missing

- **Speech accuracy.** Japanese dictation recovered the greeting in a recorded practice turn but still misheard the speaker’s name. A transcript correction or retry before saving would help. Try a headset and built-in mic and record which words changed.
- **Teaching quality.** The small local model can give an incorrect reading or prompt. There is no validated pronunciation score. Compare its teaching with the actual card and check whether the displayed phrase matches the spoken one throughout a session.
- **Public Satslan demo.** The integration tests use synthetic data. Reviewers who lack the separate service still need an end-to-end demo course to exercise the real interface.
- **Task feedback.** A bark can follow an ordinary completed reply. Tie it to a confirmed successful task and check whether it overlaps speech.
- **Distribution.** The Mac preview is ad-hoc signed. Developer ID signing, notarization and a verified clean install on another Mac are the next release steps. Hermes integration, Raspberry Pi deployment and an Android version of Subbu are future work.

## Repeat the checks

From the repository root on a Mac with the build prerequisites installed:

```sh
./build-mac.sh
(cd showcase/tauri/sidecar && npm test)
cargo test --locked --manifest-path showcase/tauri/src-tauri/Cargo.toml
showcase/tauri/src-tauri/target/release/bundle/macos/Subbalaxmi.app/Contents/MacOS/jarvis-voice --test-wake
codesign --verify --deep --strict showcase/tauri/src-tauri/target/release/bundle/macos/Subbalaxmi.app
```

If your installed Swift compiler and default SDK differ, set `SDKROOT` to the compatible installed SDK before running the tests. This build used the MacOSX26.5 SDK. To exercise just the optional integration, run `node test/satslan.test.mjs` from `showcase/tauri/sidecar` after installing dependencies.

When reporting an issue, include the release tag, exact words used, what Subbu heard, what she did and what you expected. Share a short redacted example. Keep your data folder, tokens and personal lesson history private. [Open a GitHub issue](https://github.com/satszzs/Subbalaxmi/issues)
