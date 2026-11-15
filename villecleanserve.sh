#!/bin/bash

# Install dependencies
# npx lightningcss-cli ./source/resource/mantine/core/styles/allcorestyles.css --bundle -o ./source/resource/ville/theme/clean/css/allcorestyles-mini.css -m
npx lightningcss-cli ./source/resource/ville/theme/clean/css/mantine-widgets.css --bundle -o ./source/resource/ville/theme/clean/css/mantine-widgets-mini.css -m

# Build the project
echo "Cleaning..."
npx qx clean
echo "Cleaning done."

# Start the application
npx qx serve -c compile.json