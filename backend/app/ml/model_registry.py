class ModelRegistry:
    def register_model(self, name: str, path: str, model_type: str):
        pass
        
    def load_model(self, name: str):
        pass
        
    def list_models(self):
        return []
        
    def get_model_status(self, name: str):
        return "Not Loaded"
