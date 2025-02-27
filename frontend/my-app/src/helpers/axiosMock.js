import axios from 'axios';
import MockAdapter from "axios-mock-adapter";

const mock = new MockAdapter(axios, {delayResponse:500})

const saved_recipe = {name:"", image:"", description:"", ingredients:[], instructions:[]}

mock.onGet("api/saved-recipe").reply(200, saved_recipe);

export default axios;