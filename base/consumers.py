import json
import torch
from channels.generic.websocket import AsyncWebsocketConsumer

class BoundaryConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()

    async def disconnect(self, close_code):
        pass

    async def receive(self, text_data):
        data = json.loads(text_data)
        X = torch.tensor(data["X"], dtype=torch.float)
        y = torch.tensor(data["y"], dtype=torch.float)

        model = torch.nn.Sequential(
            torch.nn.Linear(X.shape[1], 4),
            torch.nn.ReLU(),
            torch.nn.Linear(4, 1)
        )

        optimizer = torch.optim.SGD(model.parameters(), lr=0.1)
        loss_fn = torch.nn.BCEWithLogitsLoss()

        epochs = 300
        for epoch in range(epochs):
            optimizer.zero_grad()
            y_pred = model(X)
            loss = loss_fn(y_pred, y)
            loss.backward()
            optimizer.step()
    
            if epoch % 50 == 0:
                await self.send(text_data=json.dumps({
                    "epoch": epoch,
                    "loss": loss.item()
                }))
