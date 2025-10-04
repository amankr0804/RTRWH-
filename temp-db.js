// Temporary in-memory database for testing
let users = [];
let assessments = [];
let userIdCounter = 1;
let assessmentIdCounter = 1;

class TempUser {
    constructor(data) {
        this.id = userIdCounter++;
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
        this.isActive = true;
        this.preferences = data.preferences || {
            language: 'en',
            units: 'metric',
            notifications: true
        };
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    static create(data) {
        const user = new TempUser(data);
        users.push(user);
        return user;
    }

    static findByEmail(email) {
        return users.find(user => user.email === email);
    }

    static findById(id) {
        return users.find(user => user.id === parseInt(id));
    }

    static updateById(id, data) {
        const userIndex = users.findIndex(user => user.id === parseInt(id));
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...data, updatedAt: new Date() };
            return users[userIndex];
        }
        return null;
    }

    static deleteById(id) {
        const userIndex = users.findIndex(user => user.id === parseInt(id));
        if (userIndex !== -1) {
            return users.splice(userIndex, 1)[0];
        }
        return null;
    }
}

class TempAssessment {
    constructor(data) {
        this.id = assessmentIdCounter++;
        this.userId = data.userId;
        this.location = data.location;
        this.propertyDetails = data.propertyDetails;
        this.results = data.results;
        this.environmentalData = data.environmentalData;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    static create(data) {
        const assessment = new TempAssessment(data);
        assessments.push(assessment);
        return assessment;
    }

    static findByUserId(userId, options = {}) {
        let userAssessments = assessments.filter(assessment => assessment.userId === parseInt(userId));
        
        if (options.sort) {
            userAssessments.sort((a, b) => {
                if (options.sort === '-createdAt') {
                    return new Date(b.createdAt) - new Date(a.createdAt);
                }
                return new Date(a.createdAt) - new Date(b.createdAt);
            });
        }
        
        if (options.limit) {
            userAssessments = userAssessments.slice(0, options.limit);
        }
        
        return userAssessments;
    }

    static findById(id) {
        return assessments.find(assessment => assessment.id === parseInt(id));
    }

    static updateById(id, data) {
        const assessmentIndex = assessments.findIndex(assessment => assessment.id === parseInt(id));
        if (assessmentIndex !== -1) {
            assessments[assessmentIndex] = { ...assessments[assessmentIndex], ...data, updatedAt: new Date() };
            return assessments[assessmentIndex];
        }
        return null;
    }

    static deleteById(id) {
        const assessmentIndex = assessments.findIndex(assessment => assessment.id === parseInt(id));
        if (assessmentIndex !== -1) {
            return assessments.splice(assessmentIndex, 1)[0];
        }
        return null;
    }

    static getStats(userId) {
        const userAssessments = assessments.filter(assessment => assessment.userId === parseInt(userId));
        const total = userAssessments.length;
        const avgPotential = total > 0 
            ? Math.round(userAssessments.reduce((sum, a) => sum + (a.results.potentialVolume || 0), 0) / total)
            : 0;
        const lastAssessment = total > 0 
            ? userAssessments[userAssessments.length - 1].createdAt.toLocaleDateString()
            : 'Never';
        
        return { total, avgPotential, lastAssessment };
    }
}

module.exports = {
    TempUser,
    TempAssessment
};