from django.http import HttpResponse
from django.shortcuts import render
from student.models import Student
from django.db.models import Q
from .forms import Contact_form
def home(request):
    #return HttpResponse("<h1>welcome to django world!!!</h1>")

    #select * from Student; (so instead of this u can write tablename.objects.all())
    student = Student.objects.all();#it will retrive all student's data
    #student = Student.objects.filter(first_name="vamshi",age__gt=15)#AND operator we use ,
    #student = Student.objects.filter(Q(first_name = 'sai') | Q(age__gte = 20)) #OR operator
    
    return render(request, "home.html",{'s':student})

def about(request):
    #return HttpResponse("<h1>About Page</h1>")
    return render(request, "about.html")

def contact(request):
    #return HttpResponse("<h1>Contact Us</h1><br>""<h3>If There Are Any Questions Can Contact Us<h3>")
    return render(request, "contact.html")
