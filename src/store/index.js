import {configureStore} from '@reduxjs/toolkit'
import postsReducer from './Reducer/postsReducer'

export const store =configureStore ({
    reducer:{
        posts:postsReducer
    }
})

export default store
