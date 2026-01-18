import { put, takeLatest, spawn, call } from 'redux-saga/effects'
import { fetchNewsFailed, fetchNewsRequested, fetchNewsSucceeded, fetchUpdateNewsRequested } from './reducer/newsReduser';

const API_URL = import.meta.env.VITE_API_URL;

function* fetchNewsSaga() {
    while (true) {
        try {
            const response = yield call(fetch, `${API_URL}/news`);
            if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            const data = yield response.json();
            const hasMore = data.length === 5;
            yield put(fetchNewsSucceeded({
                news: data,
                hasMore: hasMore,
                update: false,
            }));
            break;
        } catch (error) {
            yield put(fetchNewsFailed(error.message));
        }
    }
}

export function* watchfetchNews() {
    yield takeLatest(fetchNewsRequested.type, fetchNewsSaga);
}


function* fetchUpdateNewsSaga(action) {
    const id = action.payload;
    while (true) {
        try {
            const response = yield call(fetch, `${API_URL}/news?lastSeenId=${id}`);
            if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            const data = yield response.json();
            const hasMore = data.length === 5;
            yield put(fetchNewsSucceeded({
                news: data,
                hasMore: hasMore,
                update: true,
            }));
            break;
        } catch (error) {
            yield put(fetchNewsFailed({
                error:error.message,
                update: true,
            }));
        }
    }
}

export function* watchfetchUpdateNews() {
    yield takeLatest(fetchUpdateNewsRequested.type, fetchUpdateNewsSaga);
}



export default function* rootSaga() {
    yield spawn(watchfetchNews);
    yield spawn(watchfetchUpdateNews);
}