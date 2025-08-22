const corsOptions = {
    origin: ["https://the-quiz-app-wheat.vercel.app", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
};

export default corsOptions;