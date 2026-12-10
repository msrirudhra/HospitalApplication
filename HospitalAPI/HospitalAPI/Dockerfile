# Stage 1: Build the application
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build 

WORKDIR /src

COPY ["HospitalAPI.csproj","./"]
RUN dotnet restore "HospitalAPI.csproj"

COPY . .
RUN dotnet publish "HospitalAPI.csproj" -c Release -o /app/publish /p:UseAppHost=false

# stage2: runtime

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080


COPY --from=build   /app/publish . 
ENTRYPOINT ["dotnet" , "HospitalAPI.dll"] 


