# Kreyol Karaoke Learning Video Generator

A local-first pipeline that turns a song into a bilingual karaoke-style learning video.

The current MVP focuses on Haitian Kreyòl songs and produces a simple rendered `.mp4` with:

- Kreyòl on screen
- English underneath
- timing based on Whisper transcription
- optional official lyrics used as the source of truth when available

## Why this exists

A lot of Haitian songs are catchy long before the meaning is clear, especially for children of immigrants and people reconnecting with the language later.

This project is meant to help with that gap.

The goal is not subtitle-format wizardry. The goal is a real learning artifact:

- one local song file goes in
- one timed bilingual lyric video comes out

## Current status

Working MVP pipeline:

- local audio input
- Whisper-based transcription
- optional official Kreyòl lyrics import
- transcript normalization
- official lyrics matching for cleaner text
- translation fallback ladder
- rendered `.mp4` output

Current renderer uses an internal subtitle-burn approach to produce a final video.

## What it does right now

### Input
- required: local audio file
- optional: local official lyrics file

### Output
- `.mp4` video
- black background
- Kreyòl displayed prominently
- English displayed underneath
- original song audio preserved

## Architecture overview

This project is intentionally split into clear layers.

### Entry point
`src/index.ts`

Responsibilities:
- parse CLI arguments
- validate input paths
- call the workflow

### Workflow
`src/workflows/run-karaoke-workflow.ts`

Responsibilities:
- orchestrate the full pipeline
- keep the order of operations clean
- avoid leaking implementation details from services and tools

### Tools
Small focused transforms.

Examples:
- `load-official-lyrics.tool.ts`
- `normalize-transcript.tool.ts`
- `match-official-lyrics.tool.ts`
- `build-subtitles.tool.ts`

Responsibilities:
- shape or transform data
- stay narrow in scope
- avoid owning external integration logic

### Services
External integration boundaries.

Examples:
- `python-runner.ts`
- `transcription-service.ts`
- `translation-service.ts`
- `rendering-service.ts`

Responsibilities:
- isolate Python / Whisper execution
- isolate translation behavior
- isolate rendering behavior
- keep the workflow readable

## How the pipeline works

### 1. Audio input
A local song file is passed into the workflow.

### 2. Transcription
A Python script runs Whisper locally and returns structured JSON with:
- language
- timestamped transcript segments

### 3. Normalization
Raw transcript segments are cleaned and merged where helpful.

This improves:
- readability
- downstream matching
- subtitle usefulness

### 4. Optional official lyrics matching
If an official lyrics file is provided, the workflow uses it as the text truth source.

Important design choice:

- Whisper is treated mainly as timing and rough segmentation
- official lyrics are treated as truth when available

### 5. Translation
English is produced using a fallback ladder:

1. existing English passthrough
2. exact line translation
3. phrase translation
4. term hints
5. `[English pending]`

This keeps the system useful without pretending to be smarter than it is.

### 6. Rendering
The final timed bilingual lines are rendered into a playable `.mp4`.

## Infrastructure tour

### TypeScript / Node.js
Owns:
- orchestration
- file handling
- translation fallback logic
- rendering coordination

### Python
Owns:
- local Whisper transcription

### FFmpeg
Owns:
- final video rendering
- subtitle burn-in
- audio + video muxing

## Project structure

```txt
src/
  index.ts
  types/
    karaoke.ts
  workflows/
    run-karaoke-workflow.ts
  tools/
    build-subtitles.tool.ts
    load-official-lyrics.tool.ts
    match-official-lyrics.tool.ts
    normalize-transcript.tool.ts
    mock-transcribe-tool.ts
    mock-translate-tool.ts
  services/
    python-runner.ts
    transcription-service.ts
    translation-service.ts
    rendering-service.ts

python/
  transcribe_song.py
  .venv/

input/
  chokola.mp3
  chokola.kreyol.txt

output/
  karaoke-lines.ass
  chokola.mp4



⸻

Requirements
	•	Node.js
	•	Python 3
	•	Local Python virtual environment
	•	FFmpeg with subtitle/text rendering support
	•	Whisper installed inside the Python environment

⸻

Setup

1. Install JavaScript dependencies

npm install

2. Create and activate Python virtual environment

cd python
python3 -m venv .venv
source .venv/bin/activate

3. Install Python dependencies

pip install openai-whisper

4. Install FFmpeg

Make sure FFmpeg supports subtitles or drawtext:

ffmpeg -version

Optional verification:

ffmpeg -filters | grep subtitles
ffmpeg -filters | grep drawtext

5. Return to project root

cd ..


⸻

How to use

Audio only

npm run dev -- --audio ./input/chokola.mp3

This works, but results are better with official lyrics.

⸻

Audio + official lyrics (recommended)

npm run dev -- --audio ./input/chokola.mp3 --lyrics ./input/chokola.kreyol.txt


⸻

Official lyrics file format

Plain text file, one line per lyric:

M'pa konn kote l'soti
Se we'm'we l'ap pase devan m'
Depi le sa m'krezi
Flanm lanmou limen andedan m'

Notes
	•	Blank lines are ignored
	•	Whitespace is normalized
	•	English lines can remain if part of the song

⸻

Current strengths
	•	Local-first, no paid API required
	•	Modular, clean architecture
	•	Official lyrics override noisy transcription
	•	Produces real .mp4 output
	•	Bilingual learning-focused output

⸻

Current limitations
	•	Timing is “good enough”, not perfect
	•	Matching is still simple
	•	Translation is dictionary + fallback based
	•	Some lines may show [English pending]
	•	Rendering is intentionally minimal

⸻

Why the architecture matters

This project treats AI as one component, not magic.

Key principles:
	•	Whisper provides timing, not truth
	•	Official lyrics override transcription
	•	Translation is separate from rendering
	•	Workflow orchestrates
	•	Services isolate external systems

This keeps the system:
	•	understandable
	•	debuggable
	•	extensible

⸻

Planned next improvements

Version 1.1
	•	Improve timing alignment
	•	Improve lyric matching accuracy
	•	Expand translation dictionary quality

Version 1.2
	•	Add model-based translation fallback (Argos)
	•	Keep dictionary as fast path
	•	Only use [English pending] as last resort

Later
	•	Better video styling
	•	Smarter alignment logic
	•	Batch processing
	•	Potential UI / app layer

⸻

Example output

Rendered video includes:
	•	Black background
	•	Kreyòl centered on top
	•	English centered below
	•	Original audio preserved
	•	Timed lyric transitions

⸻

Milestone achieved

This project now demonstrates:
	•	Local transcription
	•	Lyrics truth override
	•	Bilingual timed output
	•	Video rendering pipeline

This is now a real multi-stage media pipeline, not just a prototype.

⸻

License

Personal project for learning and experimentation.

⸻
