import torch

from torch import nn 


from rest_framework.response import Response

from rest_framework.decorators import api_view
import numpy as np
import plotly.graph_objects as go
import json
device="cpu"

class Model1(nn.Module):
    def __init__(self):
        super().__init__()

        self.layer_1=nn.Linear(in_features=2,out_features=10)
        self.layer_2= nn.Linear(in_features=10,out_features=10)
        self.layer_3= nn.Linear(in_features=10,out_features=1)
        self.relu=nn.ReLU()
    def forward(self,x):

        return self.layer_3(self.relu(self.layer_2(self.relu(self.layer_1(x)))))

def accuracy_fn(y_true,y_pred):
    correct= torch.eq(y_true,y_pred).sum().item()
    acc=(correct/len(y_pred))*100
    return acc


    
def train(model,loss_fn,optimizer,X,y):
    epochs=1000



    for epoch in range(epochs):
        model.train()

        y_logits= model(X).squeeze()

        y_pred= torch.round(torch.sigmoid(y_logits))

        loss=loss_fn(y_logits,y)
        acc=accuracy_fn(y,y_pred)

        optimizer.zero_grad()

        loss.backward()
        optimizer.step()

        if epoch % 200==0:
            print(f" epoch: {epoch}, acc= {acc}")



def plot_decision_boundary(model,X,y):
    x_min,x_max= X[:,0].min() - 0.1 ,X[:,0].max() + 0.1
    y_min,y_max=X[:,1].min() - 0.1 , X[:,1].max() +0.1

    xx,yy= np.meshgrid(np.linspace(x_min,x_max,101),np.linspace(y_min,y_max,101))

    x_to_pred= torch.from_numpy(np.column_stack((xx.ravel(),yy.ravel()))).float()

    model.eval()
    with torch.inference_mode():
        y_logits= model(x_to_pred)

    y_pred= torch.round(torch.sigmoid(y_logits))

    y_pred=y_pred.reshape(xx.shape).detach().numpy()

    fig=go.Figure()

    fig.add_trace(
        go.Contour(
            x=np.linspace(x_min,x_max,101),
            y=np.linspace(y_min,y_max,101),
            z=y_pred,
            colorscale="Viridis",
            opacity=0.6,
            contours_coloring="fill",
            showscale=False
        )
    )
    fig.add_trace(go.Scatter(
        x=X[:,0],
        y=X[:,1],
        mode='markers',
        marker=dict(
            color=y,
            colorscale="Viridis",
            size=6,
            line=dict(width=0.5,color="black")
        )
    ))

    return json.loads(fig.to_json())




@api_view(['POST'])
def boundary(request):


    data=request.data

    X1=data.get("X1")
    X2=data.get("X2")

    y=data.get("y")

    points= list(zip(X1,X2))

    X= torch.tensor(points,dtype=torch.float).to(device)

    y= torch.tensor(y,dtype=torch.float).to(device)

    model=Model1().to(device)

    loss_fn=nn.BCEWithLogitsLoss()
    optimizer= torch.optim.SGD(params=model.parameters(),lr=0.1)
    #plot=plot_decision_boundary(model,X,y)

   
    train(model,loss_fn,optimizer,X,y)

    fig=plot_decision_boundary(model,X,y)

    return Response({"fig":fig,"status":"ok"})

