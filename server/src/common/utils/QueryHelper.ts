import { Query } from 'mongoose';

export interface IPaginationResult {
  page: number;
  limit: number;
  skip: number;
}

export class QueryHelper<T, QueryResult = T[]> {
  public query: Query<any, any>;
  private queryString: any;

  constructor(query: Query<any, any>, queryString: any) {
    this.query = query;
    this.queryString = queryString;
  }

  /**
   * Applies filtering based on query parameters
   * Replaces gte, gt, lte, lt, regex, options with Mongoose $ equivalents
   * Example: /jobs?salaryRange.min[gte]=15000000
   */
  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
    excludedFields.forEach((el) => delete queryObj[el]);

    // Advanced filtering: replace operators with $operators
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt|ne|regex|options)\b/g, (match) => `$${match}`);
    
    let parsedQuery = JSON.parse(queryStr);

    // Apply regex option settings for case insensitivity if needed
    // Example: query format: { title: { $regex: 'Node', $options: 'i' } }
    
    this.query = this.query.find(parsedQuery);
    return this;
  }

  /**
   * Sorts query results
   * Example: /jobs?sort=-createdAt,salary
   */
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt'); // Default to newest first
    }
    return this;
  }

  /**
   * Selects specific fields to return (projections)
   * Example: /jobs?fields=title,description,location
   */
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v'); // Exclude Mongoose version tag by default
    }
    return this;
  }

  /**
   * Paginate query results
   * Example: /jobs?page=2&limit=5
   */
  paginate(): IPaginationResult {
    const page = Math.max(parseInt(this.queryString.page, 10) || 1, 1);
    const limit = Math.max(Math.min(parseInt(this.queryString.limit, 10) || 10, 100), 1);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);

    return { page, limit, skip };
  }
}
