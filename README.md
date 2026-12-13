# replyra

## გახსნა Windows-ზე

GitHub-ზე აირჩიე **Code → Download ZIP**. არქივი მთლიანად ამოიღე საქაღალდეში და იქიდან გახსენი პროექტი.

ორჯერ დააწკაპუნე OPEN.cmd-ზე. ბრაუზერი გაიხსნება ავტომატურად. ფანჯარა ღია დატოვე და დასასრულებლად დააჭირე Ctrl+C-ს. საჭიროა Python 3.9 ან უფრო ახალი. npm-ის დაყენება არ გჭირდება.

**დამატებით**  
მომსახურების სრული რეჟიმისთვის backend საქაღალდეში დააყენე npm install და გაუშვი npm start. საჭიროა საკუთარი JWT_SECRET და OPENAI_API_KEY.

კოდში REDACTED აღნიშნავს შეცვლილ მნიშვნელობას. თუ სერვისს ავტორიზაცია სჭირდება, გამოიყენე საკუთარი კონფიგურაცია.

## შემოწმება

ლოკალური სერვერიდან შემოწმებულია საწყისი გვერდისა და მასთან დაკავშირებული 1 რესურსის მიღება.

## სხვა ვერსიები

ძველი ვერსიების წყაროები ცალკე განშტოებებშია. მზა გამშვები მთავარ განშტოებაზეა.

- [Replyra](https://github.com/JOJOCUP1/replyra/tree/version-150-replyra)
- [replyra_boilerplate](https://github.com/JOJOCUP1/replyra/tree/version-151-replyra-boilerplate)
- [Replyra_fixed](https://github.com/JOJOCUP1/replyra/tree/version-152-replyra-fixed)

---

## თავდაპირველი ინსტრუქცია

# Replyra Boilerplate (minimal)

What you get:
- backend: Express server with `/api/messages/send` endpoint (mock OpenAI reply).
- frontend: Vite + React demo with ChatBox calling the backend.

## Run locally

### Backend
```bash
cd backend
npm install
# copy .env.example to .env and set keys
node index.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# open http://localhost:5173
```

Notes:
- Replace the mock OpenAI call in `backend/index.js` with a real request and set `OPENAI_API_KEY` in `.env`.
- This is a starter template to speed up development. Add auth, DB models, and social API integrations next.

