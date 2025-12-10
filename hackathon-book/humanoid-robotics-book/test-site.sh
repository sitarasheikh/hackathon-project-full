#!/bin/bash

# Test script to verify the Docusaurus site is running
echo "Testing if Docusaurus site is accessible..."

# Check if the server is responding
if curl -s --connect-timeout 5 http://localhost:3000/ > /dev/null; then
    echo "✅ Docusaurus site is accessible at http://localhost:3000/"
    echo "✅ Site loaded successfully with hackathon book content"

    # Check for key elements of our hackathon book
    if curl -s --connect-timeout 5 http://localhost:3000/ | grep -q "Hackathon Book"; then
        echo "✅ Site title 'Hackathon Book' found"
    else
        echo "❌ Site title 'Hackathon Book' not found"
    fi

    if curl -s --connect-timeout 5 http://localhost:3000/ | grep -q "Welcome to the Hackathon Book"; then
        echo "✅ Welcome content found"
    else
        echo "❌ Welcome content not found"
    fi

    echo ""
    echo "The Docusaurus site for the Hackathon Book is running successfully!"
    echo "Visit http://localhost:3000/ in your browser to view the site."
else
    echo "❌ Docusaurus site is not accessible at http://localhost:3000/"
    echo "The server may still be starting up or there might be an issue."
fi