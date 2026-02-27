# Home Dashboard for Raspberry Pi Touch Display

A lightweight, customizable dashboard for Raspberry Pi with the official 7" Touch Display 2. Displays date/time, local weather, and calendar events with a swipeable carousel menu.

![Dashboard](https://img.shields.io/badge/Raspberry%20Pi-3%20%7C%204%20%7C%205-C51A4A?logo=raspberrypi)
![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- **Carousel menu** – Swipe left/right to browse modules, tap the centered card to open
- **Clock** – Large date and time display
- **Weather** – Current conditions and 7-day forecast (Open-Meteo, no API key)
- **Calendar** – Today’s events from Google Calendar (iCal URL)
- **Easily extensible** – Add new modules by editing `config.js`

## Hardware

- Raspberry Pi 3, 4, or 5
- [Raspberry Pi Touch Display 2](https://www.raspberrypi.com/products/touch-display-2/) (7", 720×1280)

## Quick Start

### 1. Prerequisites

- Raspberry Pi OS (Bookworm or newer)
- Desktop environment (for Chromium)

Update your system:

```bash
sudo apt update && sudo apt full-upgrade
```

### 2. Clone or Download

```bash
cd ~
git clone https://github.com/YOUR_USERNAME/pi-home-dashboard.git RPi
cd RPi
```

*(Replace `YOUR_USERNAME` with your GitHub username after creating the repo.)*

### 3. Configure

Edit `dashboard/js/config.js`:

- **Weather**: Set your `latitude`, `longitude`, and `timezone`
- **Calendar**: Add your Google Calendar iCal URL (optional, leave empty for demo)

### 4. Run

```bash
chmod +x start-dashboard.sh
./start-dashboard.sh
```

### 5. Autostart on Boot (Optional)

Copy the desktop file to autostart:

```bash
mkdir -p ~/.config/autostart
cp autostart-dashboard.desktop ~/.config/autostart/
```

Edit the `Exec` path in `~/.config/autostart/autostart-dashboard.desktop` if your install path differs from `/home/pi/RPi/`.

## Adding New Modules

1. Create a new view in `dashboard/views/`, e.g. `notes.html`
2. Add the module to `dashboard/js/config.js`:

```javascript
{
  id: 'notes',
  name: 'Notes',
  description: 'Quick notes',
  icon: '📝',
  view: 'views/notes.html',
},
```

3. The new card appears in the carousel automatically.

## Google Calendar Setup

1. Open [Google Calendar](https://calendar.google.com)
2. Select the calendar → Settings → Integrate calendar
3. Copy the **Secret address in iCal format**
4. Paste into `config.js` → `calendar.icalUrl`

## Project Structure

```
RPi/
├── dashboard/
│   ├── index.html       # Main carousel
│   ├── css/styles.css
│   ├── js/
│   │   ├── config.js    # Configuration (edit this)
│   │   ├── app.js       # Carousel logic
│   │   ├── weather.js
│   │   └── calendar.js
│   └── views/
│       ├── clock.html
│       ├── weather.html
│       └── calendar.html
├── start-dashboard.sh
├── autostart-dashboard.desktop
└── README.md
```

## Troubleshooting

- **Display not detected**: Ensure Raspberry Pi OS is up to date (`sudo apt full-upgrade`)
- **Touch not working**: Touch Display 2 is supported natively in Bookworm
- **Chromium errors**: Run `start-dashboard.sh` from a terminal to see output
- **CORS / calendar fetch fails**: Use a local server for development, or ensure your iCal URL allows cross-origin requests

## License

MIT
