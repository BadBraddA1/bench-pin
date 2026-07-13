# Bench Pin

iPad (and phone) helper for the soldering bench: remember how cables and connectors are pinned so you can take them apart and put them back right.

**Recommended** standards + **custom jobs** for what you actually found on the cable.

## What it does (MVP)

1. Browse recommended pinouts  
   - Edison (NEMA 5-15)  
   - XLR 3-pin  
   - powerCON  
2. Start a **custom job** from a standard  
3. Match each pin to a wire color (tap swatches)  
4. Save notes — stored on-device (offline)

Not a code book or certification tool. Meter before you hot it.

## Run

```bash
cd ~/bench-pin
npm start
# then press i for iOS Simulator, or scan QR with Expo Go on iPad
```

iPad: Expo Go works great for trying the flow.

## Product notes

- Name: **Bench Pin** (soldering friend)
- One job: pin ↔ wire color for a connector
- Photo overlay: planned next
- More connectors (Speakon, Socapex, EtherCON, etc.): later

Part of the Fogarty shop tooling family (alongside [Flex Fleet](https://github.com/BadBraddA1/flex-fleet)).

## Stack

Expo Router + React Native, AsyncStorage for jobs, dark industrial UI (graphite + copper).
