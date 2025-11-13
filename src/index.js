import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';

import { createStore, applyMiddleware } from 'redux';
import { Provider } from 'react-redux';
import rootReducer from './reducers';
import thunk from 'redux-thunk'

import { fetchMemes } from './actions'

const store = createStore(rootReducer, applyMiddleware(thunk));

store.subscribe(()=> console.log('store', store.getState()));
store.dispatch(fetchMemes());

const root = createRoot(document.getElementById('root'));
root.render(
<Provider store={store}>
    <App/>
</Provider>);