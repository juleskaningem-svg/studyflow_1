from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_env: str = "development"
    database_url: str = "sqlite:///./studyflow.db"
    secret_key: str = "dev-secret"
    log_level: str = "INFO"
    api_prefix: str = "/api"
    model_config = {"env_file": ".env", "extra": "ignore"}

settings = Settings()