import { sequelize } from "../config.js/dbConfig.js";
import { postModel } from "./post.model.js";
import { userModel } from "./user.model.js";

const db = {};
db.sequelize = sequelize;

db.User = userModel(sequelize);
db.Post = postModel(sequelize);

db.User.hasMany(db.Post, { foreignKey: "userId" });
db.Post.belongsTo(db.User, { foreignKey: "userId" });

export default db;
