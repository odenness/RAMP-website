<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" alt="RAMP" width="360">
  </picture>
</h1>

**RAMP** is the **R**iver **A**nd **M**arsh **P**oller. It shows live river, marsh and rain
levels around Barcombe and Ringmer, East Sussex, keeps their history, and tells you when the
water is rising.

**[Visit the website](https://odenness.github.io/RAMP-website/)** or
**[download the latest version](https://github.com/odenness/RAMP-website/releases/latest)**.

![The RAMP desktop app, with a list of gauges and a week of levels and rain at Beddingham marsh](site/app-marsh.png)

## Desktop app

Coming soon: these downloads arrive with version 0.2.0.

- **Windows:** [download the app](https://github.com/odenness/RAMP-website/releases/latest/download/RAMP-desktop-windows-x64.zip), extract it and
  double-click `RAMP.exe`.
- **macOS:** [download the app](https://github.com/odenness/RAMP-website/releases/latest/download/RAMP-desktop-macos-universal.zip), unzip it and move
  RAMP to Applications.

The app is not signed, so Windows or macOS may block it the first time. The
[website](https://odenness.github.io/RAMP-website/#download) explains how to open it.

## In a terminal

![The terminal dashboard, with a card for each gauge, a 24 hour chart and a rainfall strip](site/dashboard.png)

**macOS**, in Terminal:

```sh
curl -fL https://github.com/odenness/RAMP-website/releases/latest/download/ouse-cli-macos-universal.tar.gz | tar -xz
./ouse-cli status
```

**Windows**, in PowerShell:

```powershell
curl.exe -fLO https://github.com/odenness/RAMP-website/releases/latest/download/ouse-cli-windows-x64.zip
tar -xf ouse-cli-windows-x64.zip
.\ouse-cli status
```

**Linux**:

```sh
curl -fL https://github.com/odenness/RAMP-website/releases/latest/download/ouse-cli-linux-x64.tar.gz | tar -xz
./ouse-cli status
```

Then try `ouse-cli tui` for the live dashboard. The [website](https://odenness.github.io/RAMP-website/#commands)
explains every command.

## Not a flood warning service

RAMP is a hobby tool. For warnings, use [Check for flooding](https://www.gov.uk/check-flooding)
or call Floodline on 0345 988 1188.

## About this repository

It holds the website, in `site/`, and the public downloads, under
[Releases](https://github.com/odenness/RAMP-website/releases). Changes to `site/` on `main` go
live by themselves.

Uses Environment Agency flood and river level data from the real-time data API (Beta), under the
[Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
