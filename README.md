# qwerty-fr-chromeos
Provide a 'French (QWERTY-fr)' layout for ChromeOS devices. It is a subset of the [QWERTY-fr](https://github.com/qwerty-fr/qwerty-fr) layout. Most keys needed to write French are implemented, others aren't.

## Installation
1. Clone this repository
1. Go to `chrome://extensions`
1. Turn on Developper mode (top right)
1. Click "Load unpacked"
1. Select the folder containing the repository
1. Enable the extension
1. QWERTY-fr layout is available in system settings

## Limitations

* This is a subset of the qwerty-fr layout.
* This doesn't work in Crostini (Linux VMs).
* There are character encoding issues in some ChromeOS apps (e.g. Terminal).
* The layout isn't available before login/on lock screen (ChromeOS limitation).