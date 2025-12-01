import LandingController from './LandingController'
import ContactController from './ContactController'

const Web = {
    LandingController: Object.assign(LandingController, LandingController),
    ContactController: Object.assign(ContactController, ContactController),
}

export default Web