import torch

from torch import nn 
#from helper_functions import plot_decision_boundary

from rest_framework.response import Response

from rest_framework.decorators import api_view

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
    return Response({"status":"ok"})

