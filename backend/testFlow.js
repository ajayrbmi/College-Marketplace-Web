const BASE_URL = 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        }
    });

    const text = await res.text();
    let data;
    try {
        data = text ? JSON.parse(text) : {};
    } catch (e) {
        data = text;
    }

    if (!res.ok) {
        throw new Error(JSON.stringify(data));
    }
    return data;
}

async function runTests() {
    console.log('--- STARTING INTERNAL TESTS ---');

    try {
        let token = '';
        const testEmail = `testadmin${Date.now()}@edusmart.com`;

        console.log('Testing User Registration...');
        let regData;
        try {
            regData = await request('/auth/register', {
                method: 'POST',
                body: JSON.stringify({
                    name: 'Test Setup Admin',
                    email: testEmail,
                    password: 'password123'
                })
            });
            token = regData.token;
            console.log('✅ Registration Successful!');
        } catch (e) {
            console.error('❌ Registration Failed:', e.message);
            return;
        }

        console.log('Testing Leaderboard Fetch...');
        const leaderboard = await request('/auth/leaderboard');
        console.log(`✅ Leaderboard fetched. Users found: ${leaderboard.length}`);

        console.log('Testing Quiz Fetching...');
        const quizzes = await request('/quizzes');
        console.log(`✅ Quizzes fetched. Found: ${quizzes.length}`);

        if (quizzes.length > 0) {
            const testQuiz = quizzes[0];
            console.log(`Testing Quiz Submission for Quiz ${testQuiz._id}...`);

            const submitResult = await request(`/quizzes/${testQuiz._id}/submit`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
                body: JSON.stringify({ answers: [] })
            });

            console.log(`✅ Quiz submitted successfully! Data:`, submitResult);

            const profile = await request('/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log(`✅ Profile fetched successfully. Current Score: ${profile.score}`);
        } else {
            console.log('⚠️ No quizzes in DB to test submission.');
        }

        console.log('--- ALL TESTS PASSED SUCCESSFULLY! ---');

    } catch (error) {
        console.error('❌ VALIDATION FAILED:', error.message);
    }
}

runTests();
