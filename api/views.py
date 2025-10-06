from rest_framework.response import Response

from rest_framework.decorators import api_view

from sklearn.datasets import make_circles,make_blobs, make_moons


@api_view(['POST'])
def circles(request):
    dataset_type = request.data.get('dataset', 'circle')
    noise = float(request.data.get('noise', 0.1))
    n_s = int(request.data.get('n_s', 200))

    if dataset_type == 'circle':
        X, y = make_circles(n_samples=n_s, noise=noise, random_state=42)
    elif dataset_type == 'moons':
        X, y = make_moons(n_samples=n_s, noise=noise, random_state=42)
    elif dataset_type == 'gaussian' or dataset_type == 'blobs':
        X, y = make_blobs(n_samples=n_s, centers=2, cluster_std=noise*2.5, random_state=42)
    else:
        X, y = np.zeros((n_s, 2)), np.zeros(n_s)  

    return Response({'X': X.tolist(), 'y': y.tolist()})

   