from pathlib import Path
import joblib
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
ARTIFACT = Path(__file__).resolve().parent / 'artifacts' / 'iris.joblib'
def train() -> None:
    data = load_iris()
    model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500, random_state=42))
    model.fit(data.data, data.target)
    ARTIFACT.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, ARTIFACT)
    print(f'Saved deterministic Iris model to {ARTIFACT}')
if __name__ == '__main__':
    train()
