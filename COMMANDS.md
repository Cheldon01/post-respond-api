1. ติดตั้งและรันเซิร์ฟเวอร์
```powershell
npm install
npm run start:dev
```

2. ดูตารางเรียนรวมทั้งสัปดาห์
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/schedule" -Method Get
```

3. ดูตารางเรียนและการบ้านเฉพาะวัน
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/schedule/monday" -Method Get
Invoke-RestMethod -Uri "http://localhost:3000/schedule/tuesday" -Method Get
Invoke-RestMethod -Uri "http://localhost:3000/schedule/wednesday" -Method Get
Invoke-RestMethod -Uri "http://localhost:3000/schedule/thursday" -Method Get
Invoke-RestMethod -Uri "http://localhost:3000/schedule/friday" -Method Get
```

4. สุ่มสถานะการบ้านใหม่ทั้งสัปดาห์
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/schedule/randomize-homework" -Method Post
```
