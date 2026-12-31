import { fetchLeaderboard } from '../content.js';
import { localize } from '../util.js';

import Spinner from '../components/Spinner.js';

export default {
    components: {
        Spinner,
    },
    data: () => ({
        leaderboard: [],
        loading: true,
        selected: 0,
        err: [],
    }),
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-leaderboard-container">
            <div class="page-leaderboard">
                <div class="error-container">
                    <p class="error" v-if="err.length > 0">
                        Leaderboard may be incorrect, as the following levels could not be loaded: {{ err.join(', ') }}
                    </p>
                </div>
                <div class="board-container">
                    <table class="board">
                        <tr v-for="(ientry, i) in leaderboard">
                            <td class="rank">
                                <p class="type-label-lg">#{{ i + 1 }}</p>
                            </td>
                            <td class="total">
                                <p class="type-label-lg">{{ localize(ientry.total) }}</p>
                            </td>
                            <td class="user" :class="{ 'active': selected == i }">
                                <button @click="selected = i">
                                    <span class="type-label-lg">{{ ientry.user }}</span>
                                </button>
                            </td>
                        </tr>
                    </table>
                </div>
                <div class="player-container">
                    <div class="player">
                        <h1>#{{ selected + 1 }} {{ entry.user }}</h1>
                        <h3>{{ entry.total }}</h3>
                        <h2 v-if="entry.verified.length > 0">Verified ({{ entry.verified.length}})</h2>
                        <table class="table">
                            <tr v-for="score in entry.verified">
                                <td class="rank">
                                    <p>#{{ score.rank }}</p>
                                </td>
                                <td class="level">
                                    <a class="type-label-lg" class="level" :class="{ 
                        'amethyst': score.rank <= 2 , 
                        'pearl': (score.rank >= 3) && (score.rank <= 9) , 
                        'diamond': (score.rank >= 10) && (score.rank <= 29) , 
                        'ruby': (score.rank >= 30) && (score.rank <= 68) , 
                        'emerald': (score.rank >= 69) && (score.rank <= 110) , 
                        'jade': (score.rank >= 111) && (score.rank <= 141) , 
                        'osmium': (score.rank >= 142) && (score.rank <= 176) ,
                        'sapphire': (score.rank >= 177) && (score.rank <= 196) , 
                        'titanium': (score.rank >= 197) && (score.rank <= 223) ,
                        'platinum': (score.rank >= 224) && (score.rank <= 248) , 
                        'amber': (score.rank >= 249) && (score.rank <= 287) , 
                        'gold': (score.rank >= 288) && (score.rank <= 324) , 
                        'silver': (score.rank >= 325) && (score.rank <= 356) , 
                        'bronze': (score.rank >= 357) && (score.rank <= 390) , 
                        'copper': (score.rank >= 391) && (score.rank <= 416) , 
                        'beginner': (score.rank >= 417)}"  target="_blank" :href="score.link">{{ score.level }}</a>
                                </td>
                                <td class="score">
                                    <p>+{{ localize(score.score) }}</p>
                                </td>
                            </tr>
                        </table>
                        <h2 v-if="entry.completed.length > 0">Completed ({{ entry.completed.length }})</h2>
                        <table class="table">
                            <tr v-for="score in entry.completed">
                                <td class="rank">
                                    <p>#{{ score.rank }}</p>
                                </td>
                                <td class="level">
                                    <a class="type-label-lg" class="level" :class="{ 
                        'amethyst': score.rank <= 2 , 
                        'pearl': (score.rank >= 3) && (score.rank <= 9) , 
                        'diamond': (score.rank >= 10) && (score.rank <= 29) , 
                        'ruby': (score.rank >= 30) && (score.rank <= 68) , 
                        'emerald': (score.rank >= 69) && (score.rank <= 110) , 
                        'jade': (score.rank >= 111) && (score.rank <= 141) , 
                        'osmium': (score.rank >= 142) && (score.rank <= 176) ,
                        'sapphire': (score.rank >= 177) && (score.rank <= 196) , 
                        'titanium': (score.rank >= 197) && (score.rank <= 223) ,
                        'platinum': (score.rank >= 224) && (score.rank <= 248) , 
                        'amber': (score.rank >= 249) && (score.rank <= 287) , 
                        'gold': (score.rank >= 288) && (score.rank <= 324) , 
                        'silver': (score.rank >= 325) && (score.rank <= 356) , 
                        'bronze': (score.rank >= 357) && (score.rank <= 390) , 
                        'copper': (score.rank >= 391) && (score.rank <= 416) , 
                        'beginner': (score.rank >= 417)}"  target="_blank" :href="score.link">{{ score.level }}</a>
                                </td>
                                <td class="score">
                                    <p>+{{ localize(score.score) }}</p>
                                </td>
                            </tr>
                        </table>
                        <h2 v-if="entry.progressed.length > 0">Progressed ({{entry.progressed.length}})</h2>
                        <table class="table">
                            <tr v-for="score in entry.progressed">
                                <td class="rank">
                                    <p>#{{ score.rank }}</p>
                                </td>
                                <td class="level">
                                    <a class="type-label-lg" class="level" :class="{ 
                        'amethyst': score.rank <= 2 , 
                        'pearl': (score.rank >= 3) && (score.rank <= 9) , 
                        'diamond': (score.rank >= 10) && (score.rank <= 29) , 
                        'ruby': (score.rank >= 30) && (score.rank <= 68) , 
                        'emerald': (score.rank >= 69) && (score.rank <= 110) , 
                        'jade': (score.rank >= 111) && (score.rank <= 141) , 
                        'osmium': (score.rank >= 142) && (score.rank <= 176) ,
                        'sapphire': (score.rank >= 177) && (score.rank <= 196) , 
                        'titanium': (score.rank >= 197) && (score.rank <= 223) ,
                        'platinum': (score.rank >= 224) && (score.rank <= 248) , 
                        'amber': (score.rank >= 249) && (score.rank <= 287) , 
                        'gold': (score.rank >= 288) && (score.rank <= 324) , 
                        'silver': (score.rank >= 325) && (score.rank <= 356) , 
                        'bronze': (score.rank >= 357) && (score.rank <= 390) , 
                        'copper': (score.rank >= 391) && (score.rank <= 416) , 
                        'beginner': (score.rank >= 417)}" target="_blank" :href="score.link">{{ score.percent }}% {{ score.level }}</a>
                                </td>
                                <td class="score">
                                    <p>+{{ localize(score.score) }}</p>
                                </td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    `,
    computed: {
        entry() {
            return this.leaderboard[this.selected];
        },
    },
    async mounted() {
        const [leaderboard, err] = await fetchLeaderboard();
        this.leaderboard = leaderboard;
        this.err = err;
        // Hide loading spinner
        this.loading = false;
    },
    methods: {
        localize,
    },
};
