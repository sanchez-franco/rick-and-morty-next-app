import { AuthModel, CharacterModel } from '../models';
import { AuthController, CharacterController } from '../controllers';

class MVCStore {
  // Models
  authModel: AuthModel;
  characterModel: CharacterModel;

  // Controllers
  authController: AuthController;
  characterController: CharacterController;

  constructor() {
    // Initialize models
    this.authModel = new AuthModel();
    this.characterModel = new CharacterModel();

    // Initialize controllers with models
    this.authController = new AuthController(this.authModel);
    this.characterController = new CharacterController(this.characterModel);
  }
}

export const mvcStore = new MVCStore();