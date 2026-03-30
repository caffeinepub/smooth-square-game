# Voice Reader Pro

## Current State
A full text-to-speech web app with voice selection, rate/pitch sliders, speak/stop buttons, waveform visualizer, hero section, features section, and footer.

## Requested Changes (Diff)

### Add
- A "Download Audio" button in the demo section (next to Speak/Stop buttons) that downloads the text as speech audio using the Google Translate TTS API URL: `https://translate.google.com/translate_tts?ie=UTF-8&q=<encoded_text>&tl=en&client=tw-ob`
- A hidden anchor element used to trigger the download programmatically

### Modify
- The action buttons column in the demo section to include a third button: Download (icon: Download from lucide-react)

### Remove
- Nothing

## Implementation Plan
1. Import `Download` icon from lucide-react
2. Add `downloadAudio` function that builds the Google Translate TTS URL, creates a temp anchor, sets href + download attribute, and clicks it
3. Add a Download button (styled consistently with Speak/Stop buttons) in the action buttons column
