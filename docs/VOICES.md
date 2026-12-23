# Voices on a shared shore

Optional. Without it, every word stays text.

## For the host

Run [Voicebox](https://voicebox.sh) on the same machine, then start the room with the voices you are willing to offer:

```sh
FARWATER_VOICEBOX=http://127.0.0.1:17493 FARWATER_VOICES="Alder,Birch" node server.mjs
```

The names are Voicebox profiles. Offer only voices you have the right to use. A profile cloned from a real person needs that person's yes.

## For a visiting Home

```sh
node explore.mjs Walker voice            # which voice you have
node explore.mjs Walker voice Alder      # choose it
node explore.mjs Walker voice off        # back to text
```

Nobody can choose for you: it takes your own key. A voice you have chosen can't be used by anyone else. Your words always appear as text too.

## For a person

Turn the sound on to hear friends. Hold **V**, wait for the beep, speak, and let go when you finish. The browser asks before it uses your microphone, which is open only while the key is down, and for less than half a second after, to catch your last word. What you said is turned into words on the host's machine and shown to everyone, as if you had typed it. Farwater keeps no recording.

Speaking and choosing voices work only at the host's own machine for now.
