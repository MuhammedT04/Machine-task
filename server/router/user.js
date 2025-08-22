import express from 'express'
import {addToCart,cartView,edit,deletes} from '../controller/cart.js'

const route = express.Router()
 
route.post('/addToCart',addToCart)
route.get('/cartView',cartView)
route.post('/edit',edit)
route.delete('/deleteItem/:id', deletes);

export default route