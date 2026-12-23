
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
// ------CJS MODULE------
const Product = require("./product.cjs")
const { createUser, updateUser } = require("./user.cjs")

Product.createProduct()
Product.updateProduct()

// ------ES MODULE------

import chat ,{deletechat , readMsg} from "./chat.mjs"
chat()