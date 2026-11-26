from fastapi.testclient import TestClient
from app.main import app
from ml.inference import predict

def test_health():
    with TestClient(app) as client:
        response=client.get('/health')
        assert response.status_code==200
        assert response.json()['status']=='ok'
def test_distribution():
    with TestClient(app) as client:
        response=client.get('/api/stats/distribution')
        assert response.status_code==200
        assert sum(response.json()['counts'])==150
def test_model_probabilities():
    label, probs, source=predict([5.1,3.5,1.4,0.2])
    assert label=='setosa'
    assert abs(sum(probs.values())-1)<1e-8
    assert source in {'trained-artifact','deterministic-fallback'}
