# lune live

A Wizard of Oz showcase prototype for **lune**, the semi-autonomous e-scooter, made for 05-360 Project 3 (CMU Wushi Team, Section E). The persona is Nina, the night rider.

There are four screens, and each one is a link to the same page:

| Screen | Link ending | Runs on |
| --- | --- | --- |
| Scooter phone display | `#display` | the iPhone on the scooter |
| Wizard of Oz controller | `#control` | the laptop |
| Visitor's lune app | `#app` | the visitor's phone |
| Rider's first-person view | `#view` | a laptop or TV for spectators |

## Run it

1. Open `https://<your-name>.github.io/lune/#control` on the laptop.
2. Open `https://<your-name>.github.io/lune/#display` on the scooter phone in Safari and tap **Tap to start the display**.
3. The two connect on their own. Both screens show a green **Connected** badge.
4. Optional: open `#app` on a visitor's phone and `#view` on a spare screen. They follow the scooter phone on their own.

No sign-in is needed. For true full screen on the iPhone, tap Share, then **Add to Home Screen**, and open lune from the home screen.

If anything gets stuck, press **Reset all screens** on the laptop. Every screen forgets its saved codes, reloads and pairs again.

## Turn on GitHub Pages

In the repo, go to **Settings**, then **Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`, and save. After a minute the site is live at `https://<your-name>.github.io/lune/`.

## How the live link works

The screens talk through free public MQTT relays (HiveMQ, EMQX and shiftr.io), all at once, so one relay being down does not split the screens. Only demo state travels: each screen's role, the 4-digit phone code, the scooter's mode and the button presses. Nothing personal is sent.

Every screen that opens the same link joins the same room. The room name is set in `index.html` (`LINK.room`). To run a second, separate demo, add `?room=another-name` to every link, for example `.../lune/?room=team-b#control`.

## Credits

- [MQTT.js](https://github.com/mqttjs/MQTT.js) (MIT licence, in `lib/`).
- UI sounds from the CC0 `uisfx` pack and akx/Notifications (CC0). The bells, buzzes and music were made for lune.
- three.js and Google Fonts load from their public CDNs.
