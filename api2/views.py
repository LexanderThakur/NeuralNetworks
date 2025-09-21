import torch

from torch import nn 


from rest_framework.Response import Response

from rest_framework.decorators import api_view

device="cpu"

class Model1(nn.Module):
    def __init__(self):
        super().__init__()

        self.layer_1=nn.Linear(in_features=2,out_features=10)
        self.layer_2= nn.Linear(in_features=10,out_features=1)
        self.relu=nn.ReLU()
    def forward(self,x):

        return self.layer_2(self.relu(self.layer_1(x)))



    
def train(model):
    epochs=1000


    for epoch in epochs:
        model.train()

        loss=loss_fn



@api_view(['POST'])
def boundary(request):


    data=request.data

    X1=data.get("X1")
    X2=data.get("X2")

    y=data.get("colors")

    points= list(zip(X1,X2))

    X= torch.tensor(points,dtype=torch.float).to(device)

    y= torch.tensor(y,dtype=torch.float).to(device)

    model=Model1.to(device)

    loss_fn=nn.BCEWithLogitsLoss()
    optimizer= torch.optim.SGD(params=model.parameters(),lr=0.1)



    train(model,loss_fn,optimizer)


