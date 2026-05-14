# Input Services

Place future collectors here, for example:

- screenshot/window capture scheduling
- keyboard activity ingestion
- microphone/audio stream handling
- permission checks and OS-specific adapters

Keep collectors behind service interfaces so the session layer can orchestrate them without depending on implementation details.
