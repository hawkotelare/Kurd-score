const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = 3000;

// فەنکشنا کێشانا داتایێن گشتی (یاریێن بۆری و داهاتی)
async function getFullScores() {
    try {
        // ئەم دێ سایتەکێ بکار ئینین کو یاریێن ئەڤرۆ هەمییان نیشا دەت
        const { data } = await axios.get('https://www.livescores.com/');
        const $ = cheerio.load(data);
        const allMatches = [];

        // ل ڤێرە ئەم داتایان ژ بەشێن جودا دکێشین
        $('.MatchRow_matchRowWrapper__S6_S_').each((i, el) => {
            allMatches.push({
                home: $(el).find('.MatchRow_homeTeam__3_s_').text().trim(),
                away: $(el).find('.MatchRow_awayTeam__1_b_').text().trim(),
                score: $(el).find('.MatchRow_score__3_d_').text().trim() || 'VS',
                time: $(el).find('.MatchRow_status__2_1_').text().trim(), // دەم یان جۆرێ یاریێ
                status: $(el).find('.MatchRow_status__2_1_').text().includes(':') ? 'داهاتی' : 'بۆری/Live'
            });
        });

        return allMatches;
    } catch (error) {
        return [];
    }
}

app.get('/api/matches', async (req, res) => {
    const matches = await getFullScores();
    res.json(matches);
});

app.listen(PORT, () => {
    console.log(`✅ Kurd Score API is updated at http://localhost:${PORT}`);
});

