import Web from './Web'
import ArticleController from './ArticleController'
import Settings from './Settings'

const Controllers = {
    Web: Object.assign(Web, Web),
    ArticleController: Object.assign(ArticleController, ArticleController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers