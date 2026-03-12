# Tiger Card Mock Server — Vercel Deployment

## Deploy in 3 minutes

### Step 1: Push to GitHub
```bash
cd tiger-card-mock
git init
git add .
git commit -m "Tiger Card mock tool server"
git remote add origin https://github.com/YOUR_USERNAME/tiger-card-mock.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to vercel.com/new
2. Import your GitHub repo
3. Click Deploy (no config needed — Vercel auto-detects the api/ folder)
4. Wait ~30 seconds

### Step 3: Get your URL
After deploy, your endpoint will be:
```
https://tiger-card-mock.vercel.app/api/tool-handler
```
(Replace `tiger-card-mock` with whatever Vercel names your project)

### Step 4: Test it
```bash
curl -X POST https://YOUR_URL/api/tool-handler \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "toolCalls": [{
        "id": "test-123",
        "function": {
          "name": "check_onboarding_status",
          "arguments": "{}"
        }
      }]
    }
  }'
```

Should return:
```json
{
  "results": [{
    "toolCallId": "test-123",
    "result": "{\"stage\":\"ekyc_pending\",\"substatus\":\"not_started\",\"blockers\":[],\"last_updated\":\"...\"}"
  }]
}
```

### Step 5: Configure in VAPI
For each of the 4 tools in your VAPI assistant:
- Set Server URL to: `https://YOUR_URL/api/tool-handler`
- Same URL for all tools — the handler routes by tool name

## Project Structure
```
tiger-card-mock/
├── api/
│   └── tool-handler.js    ← Single serverless function, handles all 4 tools
├── package.json
├── vercel.json             ← CORS headers
└── README.md
```

## What each tool returns (mock data)

| Tool | Returns |
|------|---------|
| verify_identity | `{ verified: true }` |
| check_onboarding_status | `{ stage: "ekyc_pending", substatus: "not_started", blockers: [] }` |
| send_kyc_deep_link | `{ sent: true, channel_used: "whatsapp" }` |
| log_call_outcome | `{ logged: true }` |
