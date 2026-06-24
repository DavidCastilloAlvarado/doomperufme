curl -X POST "https://david-mkeofdu2-eastus2.cognitiveservices.azure.com/openai/deployments/gpt-image-2/images/edits?api-version=2024-02-01" \
  -H "Authorization: Bearer $AZURE_API_KEY" \
  -F "image=@image_to_edit.png" \
  -F "mask=@mask.png" \
  -F "prompt=Make this black and white"  | jq -r '.data[0].b64_json' | base64 --decode > edited_image.png