def test_create_task(client):
    r = client.post("/api/tasks", json={"title": "Лаба 6", "course_id": 1})
    assert r.status_code == 201
    assert r.json()["title"] == "Лаба 6"


def test_list_tasks(client):
    client.post("/api/tasks", json={"title": "A", "course_id": 1})
    client.post("/api/tasks", json={"title": "B", "course_id": 2})
    r = client.get("/api/tasks")
    assert r.status_code == 200
    assert r.json()["total"] >= 2


def test_validation_empty_title(client):
    r = client.post("/api/tasks", json={"title": "", "course_id": 1})
    assert r.status_code == 422


def test_validation_long_title(client):
    r = client.post("/api/tasks", json={"title": "x" * 201, "course_id": 1})
    assert r.status_code == 422


def test_get_missing(client):
    r = client.get("/api/tasks/999")
    assert r.status_code == 404


def test_delete(client):
    r = client.post("/api/tasks", json={"title": "del", "course_id": 1})
    tid = r.json()["id"]
    assert client.delete(f"/api/tasks/{tid}").status_code == 204
    assert client.delete(f"/api/tasks/{tid}").status_code == 404


def test_limit_over_100(client):
    r = client.get("/api/tasks?limit=200")
    assert r.status_code == 422


def test_health(client):
    assert client.get("/api/health").status_code == 200
    assert client.get("/api/health/ready").status_code == 200