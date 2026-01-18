import { configureStore } from "@reduxjs/toolkit";
import newsReducer  from './reducer/newsReduser'
import createSagaMiddleware from 'redux-saga'
import rootSaga from "./saga";


const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
    reducer: {
        news: newsReducer.reducer,
        
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware()
            .concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

export default store;