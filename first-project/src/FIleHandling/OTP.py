import random as r

generated_otp = str(r.randint(1000,9999))

otp_file = open("otp.txt","w")
otp_file.write(generated_otp)
otp_file.close()

user_otp = input("Enter the OTP: ")

if user_otp == generated_otp:
    print("OTP verified")
else:
    print("OTP not verified")    