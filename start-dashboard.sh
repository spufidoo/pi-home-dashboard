#!/bin/bash
# Start the Home Dashboard in Chromium kiosk mode
# For Raspberry Pi with Touch Display 2

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DASHBOARD_URL="file://${SCRIPT_DIR}/dashboard/index.html"

# Disable Chromium error dialogs and info bars
export DISPLAY="${DISPLAY:-:0}"

exec chromium-browser \
  --noerrdialogs \
  --disable-infobars \
  --disable-session-crashed-bubble \
  --disable-restore-session-state \
  --kiosk \
  --app="${DASHBOARD_URL}"
