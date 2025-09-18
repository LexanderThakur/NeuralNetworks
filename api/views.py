from rest_framework.response import Response

from rest_framework.decorators import api_view

from sklearn.datasets import make_circles


@api_view(['GET'])
def circles(request):
    X,y=make_circles(1000,noise=0.02,random_state=42)

    return Response({'X':X.tolist(),'y':y.tolist()})