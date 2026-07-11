#!/bin/bash

# Load NVM to ensure node is available in this non-interactive shell
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

cd /home/yash/pythonanywhere-login

# Run the node script
node login.js
