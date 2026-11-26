from functools import lru_cache
import joblib
import numpy as np
import torch
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from .train import ARTIFACT
@lru_cache(maxsize=1)
def get_model():
    if ARTIFACT.exists():
        return joblib.load(ARTIFACT), 'trained-artifact'
    data = load_iris()
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500, random_state=42))
    model.fit(data.data, data.target)
    return model, 'deterministic-fallback'
def predict(values: list[float]) -> tuple[str, dict[str, float], str]:
    model, source = get_model()
    probabilities = model.predict_proba(np.asarray([values], dtype=np.float64))[0]
    names = load_iris().target_names
    return str(names[int(np.argmax(probabilities))]), {str(name): float(probabilities[i]) for i, name in enumerate(names)}, source
class TinyTorchNet(torch.nn.Module):
    def __init__(self):
        super().__init__()
        self.network = torch.nn.Sequential(torch.nn.Linear(4, 8), torch.nn.ReLU(), torch.nn.Linear(8, 3))
    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.network(x)
def torch_demo(values: list[float]) -> list[float]:
    # Untrained reference architecture: output is NOT an empirical prediction.
    torch.manual_seed(42)
    model = TinyTorchNet().eval()
    with torch.inference_mode():
        return torch.softmax(model(torch.tensor([values], dtype=torch.float32)), dim=1)[0].tolist()
