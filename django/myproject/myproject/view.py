from django.shortcuts import render

def homepage(request):
    data = {
        'name': 'Pranathi',
        'location': 'KMR',
        'items': ['html', 'css', 'jvascript', 'react js'],
        'Subject': 'Maths',
        'marks': 20,

    }
    return render(request, "homepage.html")

def about(request):
    return render(request, "aboutus.html")

def contact(request):
    return render(request, "contactus.html")