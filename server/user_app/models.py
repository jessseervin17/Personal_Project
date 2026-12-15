from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from rest_framework.authtoken.models import Token
# Create your models here.
class UserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("YOU NEED AN EMAIL!!!")
        #username field?
        email=self.normalize_email(email)
        user=self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        Token.objects.create(user=user)
        return user
    
    def create_superuser(self, email, password, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        
        user = self.create_user(email, password, **extra_fields)
        return user





class Adventurer(AbstractBaseUser, PermissionsMixin):
    email = models.EmailField(unique=True)
    
    is_staff = models.BooleanField(default=False)
    is_active=models.BooleanField(default=True)
    
    USERNAME_FIELD='email'
    REQUIRED_FIELDS=[]
    
    objects = UserManager()
    
    def __str__(self):
        return self.email
