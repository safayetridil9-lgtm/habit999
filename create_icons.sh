#!/bin/bash

# Create a simple 1x1 pixel PNG (minimal valid PNG)
# This is a 1x1 white pixel PNG in base64
PNG_DATA="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg=="

echo $PNG_DATA | base64 -d > /workspaces/habit999/assets/icon.png
echo $PNG_DATA | base64 -d > /workspaces/habit999/assets/splash.png
echo $PNG_DATA | base64 -d > /workspaces/habit999/assets/adaptive-icon.png
echo $PNG_DATA | base64 -d > /workspaces/habit999/assets/favicon.png

echo "Icons created successfully!"
ls -lah /workspaces/habit999/assets/
