pipeline{
   agent any

    tools{
        nodejs 'NodeJS-22'
    }

    environment{
        DOCKER_USERNAME = "amitmahendrakar"
        FRONTEND_IMAGE = "smart-device-frontend"
        BACKEND_IMAGE = "smart-device-backend"
        VITE_API_URL = "/api"
    }

    options{
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }

    stages{
        stage("Checkout"){
            steps{
                echo "========executing Checkout========"
                checkout scm
            }
        }

        stage("Backend Dependencies"){
            steps{
                echo "========Backend Dependencies========"
                dir("backend"){
                    sh "npm ci"
                }
            }
        }

        stage("Frontend Dependencies"){
            steps{
                echo "========Frontend Dependencies========"
                dir("frontend"){
                    sh "npm ci"
                }
            }
        }

        stage("Backend Test"){
            steps{
                echo "========Backend Test========"
                dir("backend"){
                    sh "npm test"
                }
            }
        }

        stage("Frontend Build"){
            steps{
                echo "========Frontend Build========"
                dir("frontend"){
                    sh "npm run build"
                }
            }
        }

        stage("SonarQube Analysis"){
            steps{
                echo "========SonarQube Analysis========"
                withSonarQubeEnv('SonarQube'){
                    sh "SonarScanner -Dsonar.projectKey=smart-device -Dsonar.sources=backend,frontend/src"
                }
            }
        }

        stage("Quality Gate"){
            steps{
                echo "========Quality Gate========"
                timeout(time: 10, unit: 'MINUTES'){
                    waitForQualityGate abortPipeline: true
                }
            }
        }
        
        stage("Docker Build"){
            steps{
                echo "========Docker Build========"
                sh "docker build -t $DOCKER_USERNAME/$FRONTEND_IMAGE:${BUILD_NUMBER} ./frontend"
                sh "docker build -t $DOCKER_USERNAME/$BACKEND_IMAGE:${BUILD_NUMBER}  ./backend"
            }
        }

        stage("Trivy Scan"){
            steps{
                echo "========Trivy Scan========"
                sh "trivy image --exit-code 1 --severity CRITICAL $DOCKER_USERNAME/$FRONTEND_IMAGE:${BUILD_NUMBER}"
                sh "trivy image --exit-code 1 --severity CRITICAL $DOCKER_USERNAME/$BACKEND_IMAGE:${BUILD_NUMBER}"
            }
        }

        stage("Docker Push"){
            steps{
                echo "========Docker Push========"
                withCredentials([usernamePassword(credentialsId: 'docker-username', passwordVariable: 'DOCKER_PASSWORD', usernameVariable: 'DOCKER_USERNAME')]){
                    sh "echo $DOCKER_PASSWORD | docker login -u $DOCKER_USERNAME --password-stdin"
                    sh "docker push $DOCKER_USERNAME/$FRONTEND_IMAGE:${BUILD_NUMBER}"
                    sh "docker push $DOCKER_USERNAME/$BACKEND_IMAGE:${BUILD_NUMBER}"
                }
            }
        }

    }
    post{
        success{
            echo "CI/CD pipeline completed successfully!"
        }
        failure{
            echo "Pipeline failed. Check Jenkins console output."
        }
        always{
            echo "Pipeline execution completed."
        }
    }
}