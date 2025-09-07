import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Checkbox } from '../ui/checkbox';
import { Progress } from '../ui/progress';
import { ArrowLeft, Plus, Circle, CheckCircle, Clock, Flag, Calendar, MoreVertical } from 'lucide-react';

interface MinimalProductivityProps {
  onBack: () => void;
}

const tasks = [
  { id: 1, text: "Review quarterly goals", completed: true, priority: "high", dueDate: "Today" },
  { id: 2, text: "Prepare presentation slides", completed: false, priority: "high", dueDate: "Tomorrow" },
  { id: 3, text: "Schedule team meeting", completed: false, priority: "medium", dueDate: "This week" },
  { id: 4, text: "Update project documentation", completed: false, priority: "low", dueDate: "Next week" },
  { id: 5, text: "Code review for new feature", completed: true, priority: "high", dueDate: "Yesterday" }
];

const projects = [
  { name: "Website Redesign", progress: 75, tasks: 12, completed: 9 },
  { name: "Mobile App", progress: 40, tasks: 18, completed: 7 },
  { name: "Brand Guidelines", progress: 90, tasks: 8, completed: 7 }
];

export function MinimalProductivity({ onBack }: MinimalProductivityProps) {
  const [newTask, setNewTask] = useState('');
  const [taskList, setTaskList] = useState(tasks);

  const toggleTask = (id: number) => {
    setTaskList(tasks => tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTask.trim()) {
      const newTaskObj = {
        id: Date.now(),
        text: newTask,
        completed: false,
        priority: "medium" as const,
        dueDate: "Today"
      };
      setTaskList(tasks => [...tasks, newTaskObj]);
      setNewTask('');
    }
  };

  const completedTasks = taskList.filter(task => task.completed).length;
  const totalTasks = taskList.length;
  const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto min-h-screen bg-white shadow-sm">
        {/* Header */}
        <div className="border-b border-gray-100 bg-white">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-gray-600 hover:bg-gray-100"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Badge variant="outline" className="border-gray-300 text-gray-700">
                Minimal Theme
              </Badge>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-3xl text-gray-900">Good morning</h1>
              <p className="text-gray-600">
                Focus on what matters most today
              </p>
              
              {/* Daily Progress */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Daily Progress</span>
                  <span className="text-sm text-gray-900">{completedTasks}/{totalTasks} tasks</span>
                </div>
                <Progress value={progressPercent} className="bg-gray-200" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex">
          {/* Main Content */}
          <div className="flex-1 p-8">
            {/* Add Task */}
            <div className="mb-8">
              <div className="flex gap-3">
                <Input
                  placeholder="Add a new task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTask()}
                  className="flex-1 border-gray-200 focus:border-gray-400 focus:ring-0"
                />
                <Button 
                  onClick={addTask}
                  disabled={!newTask.trim()}
                  className="bg-gray-900 hover:bg-gray-800 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Task
                </Button>
              </div>
            </div>

            {/* Tasks List */}
            <div className="space-y-6">
              <h2 className="text-xl text-gray-900">Today's Tasks</h2>
              
              <div className="space-y-2">
                {taskList.map((task) => (
                  <Card
                    key={task.id}
                    className="p-4 border-gray-100 hover:border-gray-200 transition-colors cursor-pointer"
                    onClick={() => toggleTask(task.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center">
                        {task.completed ? (
                          <CheckCircle className="w-5 h-5 text-gray-900" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-300" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <p className={`${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                          {task.text}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <Badge 
                            variant="outline"
                            className={`text-xs ${
                              task.priority === 'high' ? 'border-red-200 text-red-700' :
                              task.priority === 'medium' ? 'border-yellow-200 text-yellow-700' :
                              'border-gray-200 text-gray-600'
                            }`}
                          >
                            {task.priority}
                          </Badge>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {task.dueDate}
                          </span>
                        </div>
                      </div>
                      
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 border-l border-gray-100 p-8">
            <div className="space-y-8">
              {/* Quick Stats */}
              <div>
                <h3 className="text-lg text-gray-900 mb-4">Overview</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 border-gray-100 text-center">
                    <p className="text-2xl text-gray-900">{completedTasks}</p>
                    <p className="text-xs text-gray-600">Completed</p>
                  </Card>
                  <Card className="p-4 border-gray-100 text-center">
                    <p className="text-2xl text-gray-900">{totalTasks - completedTasks}</p>
                    <p className="text-xs text-gray-600">Remaining</p>
                  </Card>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-lg text-gray-900 mb-4">Projects</h3>
                <div className="space-y-4">
                  {projects.map((project, index) => (
                    <Card key={index} className="p-4 border-gray-100">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm text-gray-900">{project.name}</h4>
                          <span className="text-xs text-gray-500">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="bg-gray-200" />
                        <p className="text-xs text-gray-600">
                          {project.completed}/{project.tasks} tasks completed
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Schedule */}
              <div>
                <h3 className="text-lg text-gray-900 mb-4">Schedule</h3>
                <Card className="p-4 border-gray-100">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-900">Team Standup</p>
                        <p className="text-xs text-gray-600">9:00 AM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-900">Client Meeting</p>
                        <p className="text-xs text-gray-600">2:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-900">Design Review</p>
                        <p className="text-xs text-gray-600">4:30 PM</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}