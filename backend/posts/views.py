import json
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from .models import Post
from django.forms.models import model_to_dict

def hello(request):
    return JsonResponse({"message": "hello bro"})

@csrf_exempt
def post_list_create(request):
    if request.method == "GET":
        posts = list(Post.objects.order_by("-created_at").values("id","title","content","created_at"))
        return JsonResponse(posts, safe=False)
    elif request.method == "POST":
        try:
            data = json.loads(request.body)
            title = data.get("title")
            content = data.get("content")
            if not title or not content:
                return HttpResponseBadRequest("title and content required")
            p = Post.objects.create(title=title, content=content)
            return JsonResponse(model_to_dict(p), status=201)
        except Exception as e:
            return HttpResponseBadRequest(str(e))
    else:
        return JsonResponse({"error":"method not allowed"}, status=405)
